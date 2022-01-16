<?php

namespace App\Domain\Event\Entity;

use App\Domain\Auth\Entity\Doctor;

class Absence extends Event
{
    public $id;

    /**
     * @var string
     */
    public $reason;

    /**
     * @var Doctor
     */
    public $doctor;
}