// Создаем вертуальную константу 
defineVirtualDevice('energy_constant', {
  title: 'Energy Constant',
  cells: {
    value: {
      type: 'value',
      value: 0,
      units: 'kWh'
    }
  }
});

// Вычисляем показание счетчика
defineRule('save_energy_constant', {
  when: function() {return true;},                              // После каждого запроса датчика делаем вычисление
  then: function() {
    var currentEnergy = dev['wb-map3e_70']['Total AP energy'];  // Указываем MQTT устройство
    dev['energy_constant']['value'] = currentEnergy + 4328;     // Делаем вычисление и записываем константу
    log.info('Вывод: ' + currentEnergy);
  }
})
