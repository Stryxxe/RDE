<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
        {
            Schema::create('status', function (Blueprint $table) {
                $table->id('statusID');
                $table->string('status', 50);
                $table->timestamps();
            });
            
            // Insert default statuses
            DB::table('status')->insert([
                ['status' => 'Draft'],
                ['status' => 'Submitted'],
                ['status' => 'Under Review'],
                ['status' => 'Revisions Required'],
                ['status' => 'Approved'],
                ['status' => 'Rejected'],
                ['status' => 'Endorsed']
            ]);
        }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('status');
    }
};
