<?php

namespace Database\Factories;

use App\Models\Service;
use App\Models\Vehicule;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Vehicule>
 */
class VehiculeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'matricule' => strtoupper(fake()->bothify('## | #### | ??')),
            'marque' => fake()->randomElement(['Renault', 'Peugeot', 'Volkswagen', 'Toyota', 'Dacia', 'Ford', 'Mercedes-Benz']),
            'modele' => fake()->randomElement(['Clio', '308', 'Golf', 'Corolla', 'Duster', 'Focus', 'Sprinter']),
            'date_affectation' => fake()->dateTimeBetween('-3 years', 'now')->format('Y-m-d'),
            'kilometrage' => fake()->numberBetween(0, 250000),
            'id_service' => Service::inRandomOrder(null)->first()->id
        ];
    }
}
