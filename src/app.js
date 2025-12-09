const express = require('express');
require('dotenv').config();
const app = express();
const mongose = require('mongoose');
const hbs = require('hbs');
const PORT = process.env.PORT;
const router = require('../routes/home');
const path = require('path');
const Product1 = require('../modles/product');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/', router);

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, '../views'));

// app.get('/api/products', async (req, res) => {
//   try {
//     const info2 = await prodcut1.find({});
//     res.status(200).json(info2);
//   } catch (error) {
//     res.status(500);
//   }
// });

// app.get('/api/products/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const info3 = await prodcut1.findById(id);
//     res.status(200).json(info3);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// app.get('/api/products/name/:name', async (req, res) => {
//   try {
//     const { name } = req.params;
//     const info4 = await prodcut1.find({ name });
//     res.status(200).json(info4);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

//this post method where data save //

// app.post('/api/products', async (req, res) => {
//   try {
//     const info = await prodcut1.create(req.body);
//     res.redirect('/add-product');
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// app.get('/products', async (req, res) => {
//   try {
//     const products = await prodcut1.find({});

//     res.render('products', { products });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

//update

// app.put('/api/products/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const info5 = await prodcut1.findByIdAndUpdate(id, req.body);
//     if (!info5) {
//       return res.status(500).json({ message: error.message });
//     }
//     const update = await prodcut1.findById(id);
//     res.status(500).json(update);
//     return;
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

//delete

// app.delete('/api/products/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const info6 = await prodcut1.findByIdAndDelete(id);

//     if (!info6) {
//       return res.status(200).json({ message: error.message });
//     }
//     res.status(200).json({
//       message: 'The deleted product is:',
//       info6,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

mongose
  .connect(process.env.DB_URL)
  .then((res) => {
    console.log('mongodb connected suceessfully');
  })

  .catch((err) => {
    return err;
  });

app.post('/api/products', async (req, res) => {
  await Product1.create(req.body);
  res.redirect('/products'); // redirect to list page
});

app.get('/api/products', async (req, res) => {
  try {
    const info = await Product1.find({});
    res.status(200).json(info);
  } catch (error) {
    res.status(500);
  }
});

// Update Product
app.post('/api/products/update/:id', async (req, res) => {
  await Product1.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/products');
});

// Delete Product
app.get('/api/products/delete/:id', async (req, res) => {
  await Product1.findByIdAndDelete(req.params.id);
  res.redirect('/products');
});

app.listen(PORT, () => {
  console.log(`hey i'm from server ${PORT}`);
});
