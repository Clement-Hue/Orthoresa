delete from django_migrations where app = 'Ortho_panel' or app='users';
Query OK, 18 rows affected (0.00 sec)

update django_content_type set app_label = 'api' where app_label = 'Ortho_panel';

delete from django_migrations;


