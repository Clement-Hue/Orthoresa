<?php

namespace App\Domain\Event\Entity;

use App\Domain\Auth\Entity\Doctor;
use App\Domain\Auth\Entity\Patient;

class Appointment extends Event
{
    private string $comment;

    private bool $confirm;

    private $takeBy;

    private Patient $patient;

    private Doctor $doctor;

    /**
     * @return string
     */
    public function getComment(): string
    {
        return $this->comment;
    }

    /**
     * @param string $comment
     */
    public function setComment(string $comment): void
    {
        $this->comment = $comment;
    }

    /**
     * @return bool
     */
    public function isConfirm(): bool
    {
        return $this->confirm;
    }

    /**
     * @param bool $confirm
     */
    public function setConfirm(bool $confirm): void
    {
        $this->confirm = $confirm;
    }

    /**
     * @return mixed
     */
    public function getTakeBy()
    {
        return $this->takeBy;
    }

    /**
     * @param mixed $takeBy
     */
    public function setTakeBy($takeBy): void
    {
        $this->takeBy = $takeBy;
    }

    /**
     * @return Patient
     */
    public function getPatient(): Patient
    {
        return $this->patient;
    }

    /**
     * @param Patient $patient
     */
    public function setPatient(Patient $patient): void
    {
        $this->patient = $patient;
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
}