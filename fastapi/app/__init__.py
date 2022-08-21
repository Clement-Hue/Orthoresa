from importlib import import_module

from settings import config

def autoload():
    for module in config.get("autoload"):
        import_module(module)

autoload()
