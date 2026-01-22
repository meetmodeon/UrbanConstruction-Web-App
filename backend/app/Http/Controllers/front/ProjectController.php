<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    //

    public function index(){
        $projects=Project::orderBy('created_at','DESC')
        ->get();

        return response()->json([
            'status'=>true,
            'data'=>$projects
        ]);
    }

    public function latestProjects(Request $request){
        $projects= Project::orderBy('created_at','DESC')
        ->where('status',1)
        ->limit($request->limit)->get();

        return response()->json([
            'status'=>true,
            'data'=>$projects
        ]);
    }

    public function project($id){
        $project = Project::find($id);

        if($project ==null){
            return response()->json([
                'status'=>true,
                'message'=>"project not found"
            ]);

        }

        return response()->json([
            'status'=>true,
            'data'=>$project
        ]);
    }
}

