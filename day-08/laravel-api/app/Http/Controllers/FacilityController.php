<?php
namespace App\Http\Controllers;

use App\Models\Facility;
use Illuminate\Http\Request;

class FacilityController extends Controller
{
    public function index()
    {
        return response()->json(Facility::all());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'location' => 'required|string',
            'cleanliness' => 'required|integer|min:0|max:100',
            'status' => 'required|string'
        ]);

        return response()->json(Facility::create($data), 201);
    }

    public function show(Facility $facility)
    {
        return response()->json($facility);
    }

    public function update(Request $request, Facility $facility)
    {
        $data = $request->validate([
            'name' => 'sometimes|required|string',
            'location' => 'sometimes|required|string',
            'cleanliness' => 'sometimes|required|integer|min:0|max:100',
            'status' => 'sometimes|required|string'
        ]);

        $facility->update($data);

        return response()->json($facility);
    }

    public function destroy(Facility $facility)
    {
        $facility->delete();

        return response()->json([
            'message' => 'Facility deleted successfully'
        ]);
    }
}
