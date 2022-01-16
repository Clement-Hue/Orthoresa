<?php

namespace App\Domain\Setting\Entity;

use App\Domain\Auth\Entity\Doctor;
use App\Domain\Auth\Entity\Patient;

class PatientSetting
{
    /**
     * @var integer
     */
    public $id;
    /**
     * @var Patient
     */
    public $patient;

    /**
     * @var Doctor
     */
    public $doctor;

    public $appointmentDuration;

    /**
     * @var string
     */
    public $pseudo;
}