<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20220119204659 extends AbstractMigration
{
    public function getDescription(): string
    {
        return "Fix time columns of 'horaire' table";
    }

    public function up(Schema $schema): void
    {
        $this->addSql("ALTER TABLE horaire modify debut_jour TIME;");
        $this->addSql("ALTER TABLE horaire modify fin_jour TIME;");
        $this->addSql("ALTER TABLE horaire modify debut_pause_midi TIME;");
        $this->addSql("ALTER TABLE horaire modify fin_pause_midi TIME;");
    }

    public function down(Schema $schema): void
    {
        $this->addSql("ALTER TABLE horaire modify debut_jour TIME(6);");
        $this->addSql("ALTER TABLE horaire modify fin_jour TIME(6);");
        $this->addSql("ALTER TABLE horaire modify debut_pause_midi TIME(6);");
        $this->addSql("ALTER TABLE horaire modify fin_pause_midi TIME(6);");
    }
}
