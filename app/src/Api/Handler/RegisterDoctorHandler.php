<?php

namespace App\Api\Handler;

use App\Api\Request\RegisterDoctor;
use App\Api\Resource\Doctor;
use Symfony\Component\Messenger\Handler\MessageHandlerInterface;

class RegisterDoctorHandler implements MessageHandlerInterface
{
    public function __construc() {

    }

    public function __invoke(RegisterDoctor $data)
    {
        $doctor = new Doctor();
        $doctor->lastname = "pierre";
        $doctor->id = 1;
        return $doctor;
    }
}