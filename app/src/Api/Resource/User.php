<?php

namespace App\Api\Resource;

class User
{
    public string $firstname;
    public string $lastname;
    /**
     * The email is unique per user
     * @var string
     */
    public string $email;
    /**
     * Accept only french phone number
     * @var string
     */
    public string $phoneNumber;
    /**
     * If the user is not active, he can't use the application
     * @var bool
     */
    public bool $isActive;
}