<?php

namespace App\Domain\Setting\Entity;


use App\Domain\Auth\Entity\Doctor;

class Setting
{
    private Days $daySetting;

    private Doctor $doctor;

    private int $openWeeks;

    /**
     * @return Days
     */
    public function getDaySetting(): Days
    {
        return $this->daySetting;
    }

    /**
     * @param Days $daySetting
     */
    public function setDaySetting(Days $daySetting): void
    {
        $this->daySetting = $daySetting;
    }

    /**
     * @return Doctor
     */
    public function getDoctor(): Doctor
    {
        return $this->doctor;
    }

    /**
     * @param Doctor $doctor
     */
    public function setDoctor(Doctor $doctor): void
    {
        $this->doctor = $doctor;
    }

    /**
     * @return int
     */
    public function getOpenWeeks(): int
    {
        return $this->openWeeks;
    }

    /**
     * @param int $openWeeks
     */
    public function setOpenWeeks(int $openWeeks): void
    {
        $this->openWeeks = $openWeeks;
    }
}