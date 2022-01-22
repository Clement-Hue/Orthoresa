<?php

namespace App\Domain\Auth\Handler;

use App\Core\Bus\CommandHandlerInterface;
use App\Domain\Auth\Command\RegisterDoctor;
use App\Exception\ApplicationException;

class RegisterDoctorHandler implements CommandHandlerInterface
{

    public function __invoke(RegisterDoctor $cmd)
    {
        throw new ApplicationException();
    }
}