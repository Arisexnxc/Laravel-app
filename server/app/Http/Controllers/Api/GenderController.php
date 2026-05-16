<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Gender;
use Illuminate\Http\Request;

class GenderController extends Controller
{
    public function loadGenders() {
        $genders = Gender::where('tbl_genders.is_deleted', false)
        ->get();

        return response()->json([
            'genders' => $genders
        ], 200);
    }

    /**
     * Read-only list for public registration (unauthenticated).
     * Returns 200 with an empty list on failure so the SPA can show guidance instead of a generic 500.
     */
    public function registerGenders()
    {
        try {
            $genders = Gender::where('tbl_genders.is_deleted', false)->get();

            return response()->json([
                'genders' => $genders,
            ], 200);
        } catch (\Throwable $e) {
            report($e);

            return response()->json([
                'genders' => [],
                'load_failed' => true,
                'message' =>
                    'Could not load genders from the database. Start MySQL in XAMPP, then in the server folder run: php artisan migrate && php artisan db:seed',
            ], 200);
        }
    }

    public function storeGender(Request $request)
     {
        $validated = $request->validate([
            'gender' => ['required', 'min:3', 'max:30']
        ]);

        Gender::create([
            'gender' => $validated['gender']
        ] );

        return response()->json([
            'message' => 'Gender Successfully Saved.'
        ], 200);
    }

    public function getGender($genderId)
     {
        $gender = Gender::find($genderId);

    return response()->json([
        'gender' => $gender
    ], 200);
    }

    public function updateGender(Request $request, Gender $gender)
     {
         $validated = $request->validate([
            'gender' => ['required', 'min:3', 'max:30']
        ]);

        $gender->update([
            'gender' => $validated['gender']
        ]);

        return response()->json([
            'gender' => $gender,
            'message' => 'Gender Successfully Updated.'
        ], 200);
    }

    public function destroyGender(Gender $gender)
     {
    $gender->update([
    'is_deleted' => true
]);

    return response()->json([
    'message' => 'Gender Successfully Deleted.'
], 200);

    }
}
