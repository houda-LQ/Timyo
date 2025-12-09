<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
     public function index()
    {
        $appointments = Appointment::where('user_id', auth()->id())->get();

        return response()->json($appointments, 200);
    
}



 public function store(Request $request)
    {
        $request->validate([
            'date' => 'required|date|after_or_equal:today',
            'time' => 'required',
        ]);

        $exists = Appointment::where('user_id', auth()->id())
            ->where('date', $request->date)
            ->where('time', $request->time)
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Vous avez déjà un rendez-vous à cet horaire.'
            ], 409);
        }

        $appointment = Appointment::create([
            'user_id' => auth()->id(),
            'date' => $request->date,
            'time' => $request->time,
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Rendez-vous créé avec succès',
            'appointment' => $appointment
        ], 201);
    }



    public function destroy($id)
    {
        $appointment = Appointment::find($id);

        if (!$appointment) {
            return response()->json(['message' => 'Rendez-vous introuvable'], 404);
        }

        if ($appointment->user_id !== auth()->id()) {
            return response()->json(['message' => 'Accès interdit'], 403);
        }

        $appointment->delete();

        return response()->json(['message' => 'Rendez-vous annulé'], 200);
    }
}
