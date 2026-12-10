"""Publica las vistas de prueba y conserva la raíz vigente de GitHub Pages."""
import os
import subprocess
import tempfile
from pathlib import Path

APP = 'preview/catalogo-visual/'
REVIEW = 'preview/entrenador/'
STABLE = '5be649503bb3bd43347d620d17d7838da01d6f31'
ROOT = Path(__file__).resolve().parents[1]


def git(*args, **kwargs):
    return subprocess.check_output(['git', '-C', str(ROOT), *args], **kwargs).decode().strip()


def tree_entries(tree):
    return dict(line.split('\t', 1)[::-1] for line in git('ls-tree', '-r', tree).splitlines())


def outside_preview(entries):
    return {path: value for path, value in entries.items() if not path.startswith((APP, REVIEW))}


def clear_paths(paths, env):
    if paths:
        payload = ('\0'.join(paths) + '\0').encode()
        git('update-index', '--force-remove', '-z', '--stdin', env=env, input=payload)


def deploy():
    head = git('rev-parse', 'HEAD')
    assert not git('status', '--porcelain'), 'Guardá los cambios antes de publicar.'
    git('fetch', '--no-tags', 'origin', 'refs/heads/catalogo-visual')
    assert git('rev-parse', 'FETCH_HEAD') == head, 'Primero publicá el commit de catalogo-visual.'
    git('fetch', '--no-tags', 'origin', 'refs/heads/gh-pages')
    parent = git('rev-parse', 'FETCH_HEAD')
    old = tree_entries(parent)
    stable = tree_entries(STABLE)
    assert outside_preview(old) == stable, 'La versión estable cambió desde la publicación verificada.'

    with tempfile.TemporaryDirectory(prefix='shelby-pages-') as folder:
        env = dict(os.environ, GIT_INDEX_FILE=str(Path(folder) / 'index'))
        git('read-tree', parent, env=env)
        clear_paths([path for path in old if path.startswith((APP, REVIEW))], env)
        git('read-tree', f'--prefix={APP}', f'{head}:public', env=env)
        trainer = tree_entries(f'{head}:public/revision')
        clear_paths([f'{APP}revision/{path}' for path in trainer], env)
        git('read-tree', f'--prefix={REVIEW}', f'{head}:public/revision', env=env)
        tree = git('write-tree', env=env)
        planned = tree_entries(tree)
        assert outside_preview(planned) == stable, 'Un archivo de la raíz estable cambiaría.'
        if planned == old:
            print(parent)
            return
        commit = git('commit-tree', tree, '-p', parent, input=f'Publish Shelby preview from {head}\n'.encode())
        git('push', 'origin', f'{commit}:refs/heads/gh-pages')
        print(commit)


if __name__ == '__main__':
    deploy()
