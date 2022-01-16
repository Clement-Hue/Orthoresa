<?php

namespace App\Domain\Event\Entity;

use App\Domain\Auth\Entity\Doctor;
use App\Domain\Auth\Entity\Patient;

class Appointment extends Event
{
    /**
     * @var string
     */
    public $comment;

    /**
     * @var boolean
     */
    public $confirm;

    public $takeBy;

    /**
     * @var Patient
     */
    public $patient;

    /**
     * @var Doctor
     */
    public $doctor;
}