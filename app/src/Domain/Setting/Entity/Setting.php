<?php

namespace App\Domain\Setting\Entity;


use App\Domain\Auth\Entity\Doctor;

class Setting
{
    private int $id;

    private Doctor $doctor;

    private int $openWeeks;

    private DaySetting $monday;

    private DaySetting $tuesday;

    private DaySetting $wednesday;

    private DaySetting $thursday;

    private DaySetting $friday;

    private DaySetting $saturday;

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
     * @return int
     */
    public function getId(): int
    {
        return $this->id;
    }

    /**
     * @return DaySetting
     */
    public function getMonday(): DaySetting
    {
        return $this->monday;
    }

    /**
     * @param DaySetting $monday
     */
    public function setMonday(DaySetting $monday): void
    {
        $this->monday = $monday;
    }

    /**
     * @return DaySetting
     */
    public function getTuesday(): DaySetting
    {
        return $this->tuesday;
    }

    /**
     * @param DaySetting $tuesday
     */
    public function setTuesday(DaySetting $tuesday): void
    {
        $this->tuesday = $tuesday;
    }

    /**
     * @return DaySetting
     */
    public function getWednesday(): DaySetting
    {
        return $this->wednesday;
    }

    /**
     * @param DaySetting $wednesday
     */
    public function setWednesday(DaySetting $wednesday): void
    {
        $this->wednesday = $wednesday;
    }

    /**
     * @return DaySetting
     */
    public function getThursday(): DaySetting
    {
        return $this->thursday;
    }

    /**
     * @param DaySetting $thursday
     */
    public function setThursday(DaySetting $thursday): void
    {
        $this->thursday = $thursday;
    }

    /**
     * @return DaySetting
     */
    public function getFriday(): DaySetting
    {
        return $this->friday;
    }

    /**
     * @param DaySetting $friday
     */
    public function setFriday(DaySetting $friday): void
    {
        $this->friday = $friday;
    }

    /**
     * @return DaySetting
     */
    public function getSaturday(): DaySetting
    {
        return $this->saturday;
    }

    /**
     * @param DaySetting $saturday
     */
    public function setSaturday(DaySetting $saturday): void
    {
        $this->saturday = $saturday;
    }

    /**
     * @param int $openWeeks
     */
    public function setOpenWeeks(int $openWeeks): void
    {
        $this->openWeeks = $openWeeks;
    }
}