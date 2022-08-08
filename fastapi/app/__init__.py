import os
import importlib.util


for root, dirs, files in os.walk("app"):
    for file in files:
        if file.endswith("handlers.py"):
            path = os.path.join(root, file)
            module_name = os.path.splitext(path.replace(os.sep, "."))[0]
            spec = importlib.util.spec_from_file_location(module_name, path)
            module = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(module)
