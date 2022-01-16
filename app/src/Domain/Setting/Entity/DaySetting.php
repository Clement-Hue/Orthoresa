<?php

namespace App\Domain\Setting\Entity;


class DaySetting
{
    public $id;

    /**
     * @var Days
     */
    public $days;

    /**
     * @var boolean
     */
    public $activate;

    public $startDay;

    public $endDay;

    public $startBreak;

    public $endBreak;
}