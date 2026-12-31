<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->nullable()->constrained()->nullOnDelete();
            $table->string('author_name');
            $table->string('location', 100)->nullable();
            $table->string('event', 100)->nullable();
            $table->unsignedTinyInteger('rating')->default(5);
            $table->text('quote');
            $table->string('image')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_verified')->default(true);
            $table->timestamps();
        });

        Schema::create('stores', function (Blueprint $table) {
            $table->id();
            $table->string('city', 100);
            $table->string('area');
            $table->text('address')->nullable();
            $table->string('phone', 25)->nullable();
            $table->string('hours', 80)->nullable();
            $table->string('highlight')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('appointments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('store_id')->nullable()->constrained()->nullOnDelete();
            $table->string('name');
            $table->string('email')->nullable();
            $table->string('phone', 25);
            $table->date('preferred_date')->nullable();
            $table->enum('consultation_type', ['video', 'in_store'])->default('video');
            $table->text('notes')->nullable();
            $table->enum('status', ['pending', 'confirmed', 'completed', 'cancelled'])->default('pending');
            $table->timestamps();
        });

        Schema::create('banners', function (Blueprint $table) {
            $table->id();
            $table->enum('slot', ['hero', 'announcement'])->default('hero');
            $table->string('eyebrow')->nullable();
            $table->string('title_line1')->nullable();
            $table->string('title_line2')->nullable();
            $table->text('subtitle')->nullable();
            $table->string('cta_label', 80)->nullable();
            $table->string('cta_href')->nullable();
            $table->string('image')->nullable();
            $table->string('alt_text')->nullable();
            $table->boolean('timeless_style')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('banners');
        Schema::dropIfExists('appointments');
        Schema::dropIfExists('stores');
        Schema::dropIfExists('reviews');
    }
};
