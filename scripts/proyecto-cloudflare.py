"""Selecciona un proyecto de Pages de Shelby Gym o lo prepara para Direct Upload."""
import json
import os
import re
import sys
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

NAMES = ('shelbygym', 'shelby-gym', 'shelbygym-rutinas', 'shelby-rutinas')
REPOSITORY = 'calderondante/shelby-gym-rutinas'
BRANCH = 'catalogo-visual'
IDENTITY = b'calderondante.github.io/Shelby-Gym-Rutinas/images/shelby-social.jpg'


def api(path, payload=None):
    url = f"https://api.cloudflare.com/client/v4/accounts/{os.environ['CLOUDFLARE_ACCOUNT_ID']}/pages/projects"
    headers = {'Authorization': f"Bearer {os.environ['CLOUDFLARE_API_TOKEN']}", 'Content-Type': 'application/json'}
    data = json.dumps(payload).encode() if payload else None
    try:
        with urlopen(Request(url + path, headers=headers, data=data), timeout=25) as response:
            return json.load(response)
    except HTTPError as error:
        codes = ', '.join(str(item['code']) for item in json.load(error).get('errors', []))
        raise ValueError(f'API de Cloudflare HTTP {error.code} (códigos: {codes or "sin código"}).') from None


def pages():
    number = 1
    while True:
        page = api(f'?per_page=50&page={number}')
        yield from page['result']
        if number >= page.get('result_info', {}).get('total_pages', number):
            return
        number += 1


def linked_repo(project):
    config = (project.get('source') or {}).get('config', {})
    return f"{config.get('owner', '')}/{config.get('repo_name', '')}".lower()


def is_shelby(project):
    if not re.fullmatch(r'[a-z0-9-]+\.pages\.dev', project.get('subdomain', '')):
        return False
    try:
        with urlopen(f"https://{project['subdomain']}/", timeout=8) as response:
            return response.status == 200 and IDENTITY in response.read(128 * 1024)
    except (URLError, TimeoutError):
        return False


def choose_project(configured):
    inventory = {project['name']: project for project in pages()}
    if configured:
        if not re.fullmatch(r'[a-z0-9-]+', configured) or configured not in inventory:
            raise ValueError('CLOUDFLARE_PAGES_PROJECT debe nombrar un proyecto existente de Pages.')
        project = inventory[configured]
        if project.get('source') and linked_repo(project) != REPOSITORY:
            raise ValueError('El proyecto seleccionado está vinculado a otro repositorio.')
        return project

    ordered = [inventory[name] for name in NAMES if name in inventory]
    native = next((project for project in [*ordered, *inventory.values()] if linked_repo(project) == REPOSITORY), None)
    if native is not None:
        return native
    for project in ordered:
        if not project.get('source') and is_shelby(project):
            return project
    name = next((name for name in NAMES if name not in inventory), '')
    if not name:
        raise ValueError('Los cuatro nombres ya corresponden a otros proyectos de la cuenta.')
    return api('', {'name': name, 'production_branch': BRANCH})['result']


def main():
    if not re.fullmatch(r'[a-fA-F0-9]{32}', os.environ['CLOUDFLARE_ACCOUNT_ID']):
        raise ValueError('CLOUDFLARE_ACCOUNT_ID debe contener el ID de la cuenta de Cloudflare.')
    project = choose_project(os.environ.get('CLOUDFLARE_PAGES_PROJECT', ''))
    git = bool(project.get('source'))
    if git and project['production_branch'] != BRANCH:
        raise ValueError(f'El proyecto Git existente debe tener la rama de producción {BRANCH}.')
    if not re.fullmatch(r'[a-z0-9-]+\.pages\.dev', project['subdomain']):
        raise ValueError('Cloudflare no devolvió un subdominio de producción de Pages válido.')
    with open(os.environ['GITHUB_OUTPUT'], 'a', encoding='utf-8') as output:
        print(f"name={project['name']}", file=output)
        print(f"branch={project['production_branch']}", file=output)
        print(f"url=https://{project['subdomain']}/", file=output)
        print('mode=' + ('git' if git else 'direct'), file=output)


if __name__ == '__main__':
    try:
        main()
    except (ValueError, URLError, TimeoutError) as error:
        sys.exit(str(error))
