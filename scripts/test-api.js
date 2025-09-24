const https = require('https')

https.get('https://dummyjson.com/products?limit=5', res => {
  let data = ''
  res.on('data', chunk => data += chunk)
  res.on('end', () => {
    try{
      const json = JSON.parse(data)
      console.log('Got', json.products.length, 'products. Sample:', json.products[0].title)
    }catch(e){
      console.error('Invalid JSON', e)
    }
  })
}).on('error', console.error)
