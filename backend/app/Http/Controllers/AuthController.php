<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Member;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|unique:members',
            'password' => 'required',
            'address' => 'required',
        ]);

        $validated['password'] = Hash::make($validated['password']);
        Member::create($validated);

        return response()->json(['message' => 'Register success'], 201);
    }

    public function login(Request $request)
    {
        $member = Member::where('name', $request->name)->first();

        if (!$member || !Hash::check($request->password, $member->password)) {
            return response()->json(['message' => 'Login failed'], 401);
        }

        return response()->json(['message' => 'Login success'], 200);
    }
}
