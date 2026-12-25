<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class CodeController extends Controller
{
    //
    function addEnroll(Request $req)
    {
        
        $user= new User;
        $user->sid=$req->input('sid');
        $user->eid = Hash::make($req->input('eid'));    
        $user->save();
       return $user;
      

    }
        
    function enrollExam(Request $req)
    {
        $sid=$req->input('sid');
        $eid=$req->input('eid');

    $user=User::where('sid',$req->sid)->first();

    
        
        if(!$user  || !Hash::check($req->eid,$user->eid))
        {
            return ["error"=>"Invalid Exam ID or Batch ID"];

        }else{
            return $user;
        }

    }

    function getEnroll()
    {
        return User::all();
    }

    function deleteEnroll($id)
    {
      $result=User::where('id',$id)->delete();
      if($result)
      {
          return ["result"=>"Enroll Deleted"];
      }else
      {
          return ["result"=>"Can Not Deleted Enroll"];
      }  
    }

    function searchEnroll($key){
        return User::where('sid' , 'Like' , "%$key%")->get();

    }

    function getEnrolls($id)
    {
        return User::find($id);
    }
     
    function updateEnroll(Request $req){
      
     $user=User::find($req->route('id'));
     $user->sid=$req->input('sid');
     // The form sends the stored hash back when the exam ID was not edited
     if($req->input('eid') !== $user->eid)
     {
         $user->eid=Hash::make($req->input('eid'));
     }
     $user->save();
     return $user;
    }  
    
}
