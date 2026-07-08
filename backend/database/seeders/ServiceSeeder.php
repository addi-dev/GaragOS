<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            [
                'nom_service' => 'Police (Sûreté Nationale)',
            ],
            [
                'nom_service' => 'Gendarmerie Royale',
            ],
            [
                'nom_service' => 'Protection Civile',
            ],
            [
                'nom_service' => 'Forces Armées Royales (FAR)',
            ],
            [
                'nom_service' => 'Forces Auxiliaires',
            ],
            [
                'nom_service' => 'Véhicules d\'État (historique)',
            ],
            [
                'nom_service' => 'Véhicules Officiels',
            ],
            [
                'nom_service' => 'Hauts Responsables (Walis, Gouverneurs)',
            ],
            [
                'nom_service' => 'Corps Consulaire',
            ],
            [
                'nom_service' => 'Corps Diplomatique',
            ],
            [
                'nom_service' => 'Douane (Administration des Douanes et Impôts Indirects)',
            ],
            [
                'nom_service' => 'Ministère de la Santé',
            ],
            [
                'nom_service' => 'Véhicules Importés en Régime Temporaire',
            ],
        ];

        DB::table('services')->insert($services);
    }
}
