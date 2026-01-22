<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Artical;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    //

    public function index(){
        $articles= Artical::orderBy('created_at','DESC')
        ->where('status',1)
        ->get();

        return response()->json([
            'status'=> true,
            'data'=>$articles
        ]);
    }

    public function latestArticles(Request $request){
        $articles= Artical::orderBy('created_at','DESC')
        ->where('status',1)
        ->limit($request->limit)
        ->get();

        return response()->json([
            'status'=> true,
            'data'=>$articles
        ]);

    }
    public function article($id){
        $article= Artical::find($id);
        if($article == null){
            return response()->json([
                'status'=>false,
                'message'=>"Article not found"
            ]);
        }

        return response()->json([
            'status'=> true,
            'data'=>$article
        ]);

    }
}
