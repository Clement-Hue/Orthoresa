<?php

namespace App\Api\Mapper;

use App\Api\Resource\Doctor;
use App\Domain\Auth\Entity\Doctor as DoctorEntity;

class DoctorMapper implements MapperInterface
{
    /**
     * @param DoctorEntity $val
     * @return Doctor
     */
    public function transform($val): Doctor
    {
        $doctor = new Doctor();
        $doctor->email = $val->getEmail();
        $doctor->lastname = $val->getLastname();
        $doctor->firstname = $val->getFirstname();
        $doctor->phoneNumber = $val->getPhoneNumber();
        $doctor->isActive = $val->getIsActive();
        return $doctor;
    }
}