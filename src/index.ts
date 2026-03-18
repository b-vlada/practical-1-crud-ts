interface Car {
  id: number;
  manufacturer: string;
  model: string;
  year: number;
  condition: 'new' | 'used';
  price: number;
}

class CarCatalog {
  private cars: Car[] = [];
  private nextId: number = 1;

  createCar(
    manufacturer: string,
    model: string,
    year: number,
    condition: 'new' | 'used',
    price: number
  ): Car {
    const newCar: Car = {
      id: this.nextId++,
      manufacturer,
      model,
      year,
      condition,
      price
    };
    this.cars.push(newCar);
    console.log(`✅ Машина добавлена: ${newCar.manufacturer} ${newCar.model}`);
    return newCar;
  }

  readAllCars(): Car[] {
    console.log('\n📋 Список всех машин:');
    if (this.cars.length === 0) {
      console.log('  Каталог пуст');
    } else {
      this.cars.forEach(car => this.printCar(car));
    }
    console.log('');
    return this.cars;
  }

  readCarById(id: number): Car | undefined {
    const car = this.cars.find(c => c.id === id);
    if (car) {
      console.log(`\n🔍 Машина с ID ${id}:`);
      this.printCar(car);
    } else {
      console.log(`❌ Машина с ID ${id} не найдена`);
    }
    return car;
  }

  updateCar(
    id: number,
    updates: Partial<Omit<Car, 'id'>>
  ): Car | undefined {
    const carIndex = this.cars.findIndex(c => c.id === id);
    if (carIndex === -1) {
      console.log(`❌ Машина с ID ${id} не найдена`);
      return undefined;
    }

    this.cars[carIndex] = { ...this.cars[carIndex], ...updates };
    console.log(`✅ Машина с ID ${id} обновлена`);
    return this.cars[carIndex];
  }

  deleteCar(id: number): boolean {
    const carIndex = this.cars.findIndex(c => c.id === id);
    if (carIndex === -1) {
      console.log(`❌ Машина с ID ${id} не найдена`);
      return false;
    }

    this.cars.splice(carIndex, 1);
    console.log(`✅ Машина с ID ${id} удалена`);
    return true;
  }

  private printCar(car: Car): void {
    console.log(`  ID: ${car.id}`);
    console.log(`  Производитель: ${car.manufacturer}`);
    console.log(`  Модель: ${car.model}`);
    console.log(`  Год: ${car.year}`);
    console.log(`  Состояние: ${car.condition === 'new' ? 'Новая' : 'Б/У'}`);
    console.log(`  Цена: $${car.price}`);
    console.log('  ---');
  }
}

function main(): void {
  console.log('🚗 Каталог автомобилей дилерского центра\n');
  
  const catalog = new CarCatalog();

  console.log('=== ДОБАВЛЕНИЕ МАШИН ===');
  catalog.createCar('Toyota', 'Camry', 2023, 'new', 35000);
  catalog.createCar('BMW', 'X5', 2022, 'used', 55000);
  catalog.createCar('Mercedes', 'E-Class', 2023, 'new', 60000);
  catalog.createCar('Audi', 'A4', 2021, 'used', 40000);

  console.log('\n=== ЧТЕНИЕ ВСЕХ МАШИН ===');
  catalog.readAllCars();

  console.log('\n=== ЧТЕНИЕ МАШИНЫ ПО ID ===');
  catalog.readCarById(2);

  console.log('\n=== ОБНОВЛЕНИЕ МАШИНЫ ===');
  catalog.updateCar(2, { price: 52000, condition: 'used' });
  catalog.readCarById(2);

  console.log('\n=== УДАЛЕНИЕ МАШИНЫ ===');
  catalog.deleteCar(4);
  catalog.readAllCars();
}

main();