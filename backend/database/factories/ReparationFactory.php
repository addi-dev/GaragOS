<?php

namespace Database\Factories;

use App\Models\Reparation;
use App\Models\TypeReparation;
use App\Models\Vehicule;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Reparation>
 */
class ReparationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $dateDebut = $this->faker->dateTimeBetween('-1 year', 'now');
        $dateFin = $this->faker->optional(0.7)->dateTimeBetween($dateDebut, $dateDebut->format('Y-m-d') . ' +15 days');

        return [
            'date_debut' => $dateDebut,
            'date_fin' => $dateFin,
            'cout' => $this->faker->randomFloat(2, 100, 5000),
            'intervalle_repetition' => $this->faker->randomElement([0, 3, 6, 12, 24]),
            'id_vehicule' => Vehicule::inRandomOrder(null)->first()?->id ?? Vehicule::factory(),
            'id_type_reparation' => TypeReparation::inRandomOrder(null)->first()?->id ?? TypeReparation::factory(),
        ];
    }
}
