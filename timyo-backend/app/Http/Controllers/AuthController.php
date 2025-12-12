<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function register(Request $request)
{
    $request->validate([
        'name' => 'required',
        'email' => 'required|email|unique:users',
        'password' => 'required|min:6',
    ]);

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => bcrypt($request->password),
    ]);

    return response()->json(['message' => 'User registered']);
}


// public function login(Request $request)
// {
//     if (!Auth::attempt($request->only('email','password'))) {
//         return response()->json(['message' => 'Invalid credentials'], 401);
//     }

//     $request->session()->regenerate();

//     return response()->json(['message' => 'Login successful']);
// }
public function login(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    if (!Auth::attempt($request->only('email', 'password'))) {
        return response()->json(['message' => 'Identifiants invalides'], 401);
    }

    $request->session()->regenerate();

    $user = Auth::user(); 

    return response()->json([
        'message' => 'Connexion réussie',
        'user' => $user
    ]);
}


public function logout(Request $request)
{
    Auth::guard('web')->logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return response()->json(['message' => 'Logged out']);
}

}
