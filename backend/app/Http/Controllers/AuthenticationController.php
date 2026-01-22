<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use PhpParser\Node\Scalar\String_;

class AuthenticationController extends Controller
{
    //
    public function authenticate(Request $request){

         $validator = Validator::make($request->all(), [
        'email' => 'required|email',
        'password' => 'required'
    ]);

    if ($validator->fails()) {
        return response()->json([
            'status' => false,
            'errors' => $validator->errors()
        ], 422);
    }

    $credentials = $request->only('email','password');

    if (!Auth::attempt($credentials)) {
        return response()->json([
            'status' => false,
            'message' => 'Either email or password is incorrect'
        ], 401);
    }

    $user = Auth::user();
    $token = $user->createToken('token')->plainTextToken;

    return response()->json([
        'status' => true,
        'token' => $token,
        'id' => $user->id,
        'name' => $user->name
    ]);
        
    }

    public function logout(){
        $user=User::find(Auth::user()->id);
        $user->tokens()->delete();

        return response()->json([
            'status'=>true,
            'message'=>'Logout successfully.'
        ]);
    }
}
