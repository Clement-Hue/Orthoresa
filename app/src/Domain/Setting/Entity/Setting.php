<?php

namespace App\Domain\Setting\Entity;

use App\Domain\Auth\Entity\Doctor;

class Setting
{
    public $daySetting;

    /**
     * @var Doctor
     */
    public $doctor;

    /**
     * @var integer
     */
    public $openWeeks;
}