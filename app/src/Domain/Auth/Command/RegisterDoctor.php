<?php

namespace App\Domain\Auth\Command;

use App\Core\Bus\Command;

class RegisterDoctor implements Command
{
    public string $firstname;

    public function __construct($firstname)
    {
        $this->firstname = $firstname;
    }
}