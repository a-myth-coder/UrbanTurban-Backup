<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Product;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */

    protected $model = Product::class;

    public function definition(): array
    {
        return [

            'title' => $this->faker->words(3,true),
            'description' => $this->faker->sentence(5),
            'price' => $this->faker->randomFloat(2,199,1999),
            'image' => 'default.jpg',
            'category' => $this->faker->randomElement(['Snapback','Trucker','Dad Cap']),
            'stock' => $this->faker->numberBetween(1,50),
            'is_active' => true,

        
        ];
    }
}
