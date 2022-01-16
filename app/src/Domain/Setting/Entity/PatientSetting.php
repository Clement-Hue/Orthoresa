<?php

namespace App\Domain\Setting\Entity;

use App\Domain\Auth\Entity\Doctor;
use App\Domain\Auth\Entity\Patient;

class PatientSetting
{
    private int $id;

    private Patient $patient;

    private Doctor $doctor;

    private $appointmentDuration;

    private string $pseudo;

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

    /**
     * @return mixed
     */
    public function getAppointmentDuration()
    {
        return $this->appointmentDuration;
    }

    /**
     * @param mixed $appointmentDuration
     */
    public function setAppointmentDuration($appointmentDuration): void
    {
        $this->appointmentDuration = $appointmentDuration;
    }

    /**
     * @return string
     */
    public function getPseudo(): string
    {
        return $this->pseudo;
    }

    /**
     * @param string $pseudo
     */
    public function setPseudo(string $pseudo): void
    {
        $this->pseudo = $pseudo;
    }
}