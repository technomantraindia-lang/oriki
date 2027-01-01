<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $fillable = ['key', 'value'];

    public static function getValue(string $key, ?string $default = null): ?string
    {
        $row = static::where('key', $key)->first();

        return $row ? $row->value : $default;
    }

    public static function setValue(string $key, ?string $value): void
    {
        static::updateOrCreate(
            ['key' => $key],
            ['value' => $value]
        );
    }

    public static function isMaintenanceMode(): bool
    {
        return static::getValue('maintenance_mode', '0') === '1';
    }

    public static function maintenanceMessage(): string
    {
        $msg = trim((string) static::getValue('maintenance_message', ''));

        return $msg !== ''
            ? $msg
            : 'Website is under maintenance. Ordering is temporarily paused.';
    }

    public static function publicPayload(): array
    {
        return [
            'maintenance_mode' => static::isMaintenanceMode(),
            'maintenance_message' => static::maintenanceMessage(),
        ];
    }
}
