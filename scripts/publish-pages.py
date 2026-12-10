"""Promueve catalogo-visual y conserva las dos rutas independientes de Pages."""
import argparse
import os
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC_BRANCH = 'refs/heads/gh-pages'
SOURCE_BRANCH = 'refs/heads/catalogo-visual'
PREVIEW = 'preview/catalogo-visual/'
REVIEW = 'preview/entrenador/'


def git(*args, **kwargs):
    return subprocess.check_output(['git', '-C', str(ROOT), *args], **kwargs).decode().strip()


def remote(ref):
    result = git('ls-remote', '--exit-code', 'origin', ref)
    return result.split()[0]


def remove_review(prefix, files, env):
    names = b''.join(f'{prefix}revision/{path}\0'.encode() for path in files)
    git('update-index', '--force-remove', '-z', '--stdin', input=names, env=env)


def deploy(backup_tag):
    assert not git('status', '--porcelain'), 'Guardá primero los cambios que vas a publicar.'
    subprocess.run(['node', str(ROOT / 'scripts/check.mjs')], check=True)
    head = git('rev-parse', 'HEAD')
    assert remote(SOURCE_BRANCH) == head, 'El commit debe estar guardado en catalogo-visual.'
    git('fetch', '--no-tags', 'origin', PUBLIC_BRANCH)
    parent = git('rev-parse', 'FETCH_HEAD')
    trainer = git('ls-tree', '-r', '--name-only', f'{head}:public/revision').splitlines()

    with tempfile.TemporaryDirectory(prefix='shelby-publicacion-') as folder:
        env = dict(os.environ, GIT_INDEX_FILE=str(Path(folder) / 'index'))
        git('read-tree', f'{head}:public', env=env)
        remove_review('', trainer, env)
        git('read-tree', f'--prefix={PREVIEW}', f'{head}:public', env=env)
        remove_review(PREVIEW, trainer, env)
        git('read-tree', f'--prefix={REVIEW}', f'{head}:public/revision', env=env)
        empty = git('hash-object', '-w', '--stdin', input=b'')
        git('update-index', '--add', '--cacheinfo', f'100644,{empty},.nojekyll', env=env)
        tree = git('write-tree', env=env)
        if tree == git('rev-parse', f'{parent}^{{tree}}'):
            print(parent)
            return
        tag = f'refs/tags/{backup_tag}'
        assert remote(tag) == parent, 'La etiqueta de respaldo debe apuntar a la publicación que se va a sustituir.'
        commit = git('commit-tree', tree, '-p', parent, input=f'Publica Shelby Gym Rutinas desde {head}\n'.encode())
        git('push', 'origin', f'{commit}:{PUBLIC_BRANCH}')
        assert remote(PUBLIC_BRANCH) == commit
        print(commit)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--backup-tag', required=True, help='Etiqueta remota de la publicación que se va a sustituir')
    deploy(parser.parse_args().backup_tag)
