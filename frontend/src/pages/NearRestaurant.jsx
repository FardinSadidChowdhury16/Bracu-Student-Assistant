function NearRestaurant() {
  const restaurants = [
    {
      name: 'Campus Café',
      location: 'Opposite BracU main gate',
      cuisine: 'Bangla & Fast Food',
      priceRange: '৳৳ (Low – Medium)',
      contact: '01700-100001',
    },
    {
      name: 'Student Biryani House',
      location: 'Near main bus stand',
      cuisine: 'Biryani & Kebab',
      priceRange: '৳৳',
      contact: '01700-100002',
    },
    {
      name: 'Green Garden Restaurant',
      location: 'Road 2, 5 min walk from campus',
      cuisine: 'Chinese & Thai',
      priceRange: '৳৳৳',
      contact: '01700-100003',
    },
    {
      name: 'Tea Time Corner',
      location: 'Beside north gate',
      cuisine: 'Snacks, Tea, Coffee',
      priceRange: '৳ (Very Low)',
      contact: '01700-100004',
    },
    {
      name: 'Food Village',
      location: 'Small food court near bus stand',
      cuisine: 'Mixed (Burger, Pasta, Rice)',
      priceRange: '৳৳',
      contact: '01700-100005',
    },
    {
      name: 'Campus Pizza Point',
      location: 'Opposite cafeteria side gate',
      cuisine: 'Pizza, Pasta',
      priceRange: '৳৳৳',
      contact: '01700-100006',
    },
    {
      name: 'Fresh Juice & Snacks',
      location: 'Lane behind main gate',
      cuisine: 'Juice, Fuchka, Chotpoti',
      priceRange: '৳',
      contact: '01700-100007',
    },
    {
      name: 'Grill & Kebab House',
      location: 'Beside nearby shopping complex',
      cuisine: 'Grill, Kebab, Nan Roti',
      priceRange: '৳৳৳',
      contact: '01700-100008',
    },
    {
      name: 'Budget Meal Corner',
      location: 'Ground floor, student market',
      cuisine: 'Set meals, khichuri',
      priceRange: '৳ (Very Low)',
      contact: '01700-100009',
    },
    {
      name: 'Ice Cream & Coffee Hub',
      location: 'Near north side bus stop',
      cuisine: 'Ice cream, cold coffee, snacks',
      priceRange: '৳৳',
      contact: '01700-100010',
    },
  ];

  return (
    <div>
      <h1>Near Restaurants</h1>
      <p>Sample list of restaurants and food places around BRAC University.</p>
      <ul>
        {restaurants.map((r, index) => (
          <li key={index} style={{ marginBottom: '10px' }}>
            <strong>{r.name}</strong>
            <br />
            Location: {r.location}
            <br />
            Cuisine: {r.cuisine}
            <br />
            Price Range: {r.priceRange}
            <br />
            Contact: {r.contact}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NearRestaurant;