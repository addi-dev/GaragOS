<?php

namespace App\Http\Controllers;

use App\Models\Reparation;
use App\Models\Vehicule;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ReparationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $reparations = Reparation::all();
        return response()->json($reparations);
    }

    public function prochaines (Request $request) {
        $query = Vehicule::with(['reparations' => function ($q) use ($request) {
            $q->orderByDesc('date_fin');

            if ($request->filled('id_type_reparation')) {
                $q->where('id_type_reparation', $request->id_type_reparation);
            }
        }, 'reparations.typeReparation']);

        if ($request->filled('matricule')) {
            $query->where('matricule', $request->matricule);
        }

        $vehicules = $query->get();

        $resultats = $vehicules->map(function ($vehicule) {
            $derniere = $vehicule->reparations->first();

            if (!$derniere || !$derniere->intervalle_repetition) {
                return null;
            }

            return [
                'matricule' => $vehicule->matricule,
                'marque' => $vehicule->marque,
                'derniere_reparation' => $derniere->date_fin,
                'type_reparation' => $derniere->typeReparation?->description,
                'intervalle_repetition' => $derniere->intervalle_repetition,
                'prochaine_reparation_prevue' => Carbon::parse($derniere->date_fin)
                    ->addMonths($derniere->intervalle_repetition)
                    ->toDateString(),
                'en_retard' => Carbon::parse($derniere->date_fin)
                    ->addMonths($derniere->intervalle_repetition)
                    ->isPast(),
            ];
        })->filter()->values();

        return response()->json($resultats);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Reparation $reparation)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Reparation $reparation)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Reparation $reparation)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Reparation $reparation)
    {
        //
    }
}
