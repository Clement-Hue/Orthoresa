<?php

namespace App\Api\Controller;

use Symfony\Component\Validator\Constraints as Assert;

class RegisterDoctorRequest
{
    #[Assert\NotBlank]
    public string $firstname;
    public string $lastname;
    public string $email;
}