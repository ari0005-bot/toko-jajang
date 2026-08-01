<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MonthlyRecap extends Model
{
    protected $fillable = [
        'branch_id',
        'year',
        'month',
        'total_revenue',
        'total_transactions',
        'total_items_sold',
        'details',
        'recapped_at',
    ];

    protected $casts = [
        'total_revenue' => 'decimal:2',
        'details' => 'array',
        'recapped_at' => 'datetime',
    ];

    public function branch()
    {
        return $this->belongsTo(Branch::class);
    }
}
