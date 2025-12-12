<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
      public function appointments()
    {
        $appointments = Appointment::with('user')->latest()->get();

        return response()->json($appointments);
    }



      public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,approved,rejected'
        ]);

        $appointment = Appointment::findOrFail($id);

        $appointment->status = $request->status;
        $appointment->save();

        return response()->json(['message' => 'Statut mis à jour']);
    }



     public function users()
    {
        $users = User::all();

        return response()->json($users);
    }


}
