const { Op } = require('sequelize');
const Product = require('../models/Product');
const Category = require('../models/Category');

// @desc    Get all products
// @route   GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const { category, search, sort, order, page, limit, manufacturer } = req.query;

    // Build where clause
    const where = {};

    if (category) {
      where.categoryId = category;
    }

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
        { activeIngredient: { [Op.like]: `%${search}%` } }
      ];
    }

    if (manufacturer) {
      where.manufacturer = manufacturer;
    }

    // Build order clause
    let orderClause = [['createdAt', 'DESC']];
    if (sort) {
      const direction = order === 'asc' ? 'ASC' : 'DESC';
      orderClause = [[sort, direction]];
    }

    // Pagination
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 12;
    const offset = (pageNum - 1) * limitNum;

    const { count, rows: products } = await Product.findAndCountAll({
      where,
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: orderClause,
      limit: limitNum,
      offset
    });

    res.json({
      success: true,
      products,
      pagination: {
        total: count,
        page: pageNum,
        pages: Math.ceil(count / limitNum),
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      message: 'Грешка при извличане на продукти',
      error: error.message
    });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Продуктът не е намерен'
      });
    }

    res.json({
      success: true,
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Грешка при извличане на продукт',
      error: error.message
    });
  }
};

// @desc    Create product
// @route   POST /api/products
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);

    const productWithCategory = await Product.findByPk(product.id, {
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
    });

    res.status(201).json({
      success: true,
      message: 'Продуктът е създаден успешно',
      product: productWithCategory
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({
      success: false,
      message: 'Грешка при създаване на продукт',
      error: error.message
    });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Продуктът не е намерен'
      });
    }

    await product.update(req.body);

    const updatedProduct = await Product.findByPk(product.id, {
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }]
    });

    res.json({
      success: true,
      message: 'Продуктът е обновен успешно',
      product: updatedProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Грешка при обновяване на продукт',
      error: error.message
    });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Продуктът не е намерен'
      });
    }

    await product.destroy();

    res.json({
      success: true,
      message: 'Продуктът е изтрит успешно'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Грешка при изтриване на продукт',
      error: error.message
    });
  }
};
