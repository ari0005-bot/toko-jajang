<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('monthly_recaps', function (Blueprint $table) {
            $table->id();
            $table->foreignId('branch_id')->nullable()->constrained()->nullOnDelete();
            $table->integer('year');
            $table->integer('month');
            $table->decimal('total_revenue', 15, 2)->default(0);
            $table->integer('total_transactions')->default(0);
            $table->integer('total_items_sold')->default(0);
            $table->json('details')->nullable();
            $table->timestamp('recapped_at')->nullable();
            $table->timestamps();

            $table->unique(['branch_id', 'year', 'month']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('monthly_recaps');
    }
};
