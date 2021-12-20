from jinja2 import Environment, select_autoescape, PackageLoader

env = Environment(loader=PackageLoader("app.core.emails"), autoescape=select_autoescape())

class EmailService:
    queue = []
    def new_email(self, to: str, template_name: str, data):
        """
        Add an email to the queue, the emails will be sent once proceed is called
        """
        template = env.get_template(template_name)
        print(template.render())
        pass

    def proceed(self):
        """
        Send all email added to the queue
        """
        pass