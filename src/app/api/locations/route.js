// Districts of Sri Lanka (subset)
const districts = [
  'Colombo','Gampaha','Kalutara','Kandy','Matale','Nuwara Eliya','Galle','Matara','Hambantota',
  'Jaffna','Kilinochchi','Mannar','Vavuniya','Mullaitivu',
  'Batticaloa','Trincomalee','Ampara',
  'Kurunegala','Puttalam',
  'Anuradhapura','Polonnaruwa',
  'Badulla','Monaragala',
  'Ratnapura','Kegalle'
]

export async function GET() {
  return Response.json(districts)
}
