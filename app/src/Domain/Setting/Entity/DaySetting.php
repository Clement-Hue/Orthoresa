<?php

namespace App\Domain\Setting\Entity;

class DaySetting
{
    private int $id;

    private Days $days;

    private bool $activate;

    private $startDay;

    private $endDay;

    private $startBreak;

    private $endBreak;

    /**
     * @return int
     */
    public function getId(): int
    {
        return $this->id;
    }

    /**
     * @param int $id
     */
    public function setId(int $id): void
    {
        $this->id = $id;
    }

    /**
     * @return Days
     */
    public function getDays(): Days
    {
        return $this->days;
    }

    /**
     * @param Days $days
     */
    public function setDays(Days $days): void
    {
        $this->days = $days;
    }

    /**
     * @return bool
     */
    public function isActivate(): bool
    {
        return $this->activate;
    }

    /**
     * @param bool $activate
     */
    public function setActivate(bool $activate): void
    {
        $this->activate = $activate;
    }

    /**
     * @return mixed
     */
    public function getStartDay()
    {
        return $this->startDay;
    }

    /**
     * @param mixed $startDay
     */
    public function setStartDay($startDay): void
    {
        $this->startDay = $startDay;
    }

    /**
     * @return mixed
     */
    public function getEndDay()
    {
        return $this->endDay;
    }

    /**
     * @param mixed $endDay
     */
    public function setEndDay($endDay): void
    {
        $this->endDay = $endDay;
    }

    /**
     * @return mixed
     */
    public function getStartBreak()
    {
        return $this->startBreak;
    }

    /**
     * @param mixed $startBreak
     */
    public function setStartBreak($startBreak): void
    {
        $this->startBreak = $startBreak;
    }

    /**
     * @return mixed
     */
    public function getEndBreak()
    {
        return $this->endBreak;
    }

    /**
     * @param mixed $endBreak
     */
    public function setEndBreak($endBreak): void
    {
        $this->endBreak = $endBreak;
    }
}