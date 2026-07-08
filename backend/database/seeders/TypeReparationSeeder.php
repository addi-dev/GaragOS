<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TypeReparationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $type_reparations = [
            ['description' => 'Vidange moteur'],
            ['description' => 'Changement de plaquettes de frein'],
            ['description' => 'Réparation de la suspension'],
            ['description' => 'Remplacement de la batterie'],
            ['description' => 'Diagnostic électronique'],
            ['description' => 'Réparation de la climatisation'],
            ['description' => 'Changement de courroie de distribution'],
            ['description' => 'Réparation de la boîte de vitesses'],
            ['description' => 'Remplacement des pneus'],
            ['description' => 'Réparation du système d\'échappement'],
        ];
        DB::table('type_reparations')->insert($type_reparations);
    }
}
