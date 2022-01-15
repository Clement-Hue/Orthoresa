<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20220112154654 extends AbstractMigration
{
    public function getDescription(): string
    {
        return "Set default values for 'is_admin' and 'reception_mail' columns";
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE user ALTER is_admin SET DEFAULT True');
        $this->addSql('ALTER TABLE user ALTER reception_mail SET DEFAULT True');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE user ALTER is_admin DROP DEFAULT');
        $this->addSql('ALTER TABLE user ALTER reception_mail DROP DEFAULT');
    }
}
