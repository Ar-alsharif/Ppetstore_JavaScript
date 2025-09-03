document.addEventListener('DOMContentLoaded', () => 
{
    const productsData = [
    {
        id: 1,
        name: 'Maine Coon',
        price: 300,
        category: 'قطط',
        image: "img/Maine Coon.jpg"
    }, 
    {
        id: 2,
        name: 'Love birds',
        price: 150,
        category: 'طيور',
        image: "img/Love birds.jpg"
    }, 
    {
        id: 3,
        name: 'Yorkshire',
        price: 400,
        category: 'كلاب',
        image: "img/Yorkshire.png"
    }, 
    {
        id: 4,
        name: 'Goldfish',
        price: 20,
        category: 'كائنات بحرية',
        image: "img/Goldfish.jpeg"
    }, 
    {
        id: 5,
        name: 'Spotted Turtle',
        price: 175,
        category: 'زواحف',
        image: "img/Spotted Turtle.jpg"
    }, 
    {
        id: 6,
        name: 'Hamister',
        price: 15,
        category: 'كائنات صغيرة',
        image: "img/Hamister.jpg"
    }, 
    {
        id: 7,
        name: 'Panther Chameleon',
        price: 500,
        category: 'زواحف',
        image: "img/Panther Chameleon.jpg"
    }, 
    {
        id: 8,
        name: 'Macaw',
        price: 100,
        category: 'طيور',
        image: "img/Macaw.jpg"
    }, 
    {
        id: 9,
        name: 'Duck',
        price: 10,
        category: 'طيور',
        image: "img/duck.jpg"
    }, 
    {
        id: 10,
        name: 'Corn Snake',
        price: 25,
        category: 'زواحف',
        image: "img/Corn Snake.jpg"
    }, 
    {
        id: 11,
        name: 'Betta Fish',
        price: 45,
        category: 'كائنات بحرية',
        image: "img/Betta Fish.jpg"
    }, 
    {
        id: 12,
        name: 'Dutch rabbit',
        price: 50,
        category: 'كائنات صغيرة',
        image: "img/Dutch rabbit.jpg"
    }];
    // بيتحكم في ال header
    function updateHeaderState() 
    {
        const authContainer = document.getElementById('auth-container');
        if (!authContainer) return;
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const currentUser = localStorage.getItem('currentUser');
        if (isLoggedIn && currentUser) 
        {
            authContainer.innerHTML = `
                <span class="user-greeting">مرحبـًـا، ${currentUser}</span>
                <a href="#" class="cart-icon-link" id="cart-dropdown-toggle">
                      <i class="fas fa-shopping-cart"></i>
                      <span id="cart-count" class="cart-count">0</span>
                  </a>
                  <div class="cart-dropdown" id="cart-dropdown">
                      <div id="cart-dropdown-items"></div>
                      <a href="cart.html" class="view-all-products-btn">عرض محتوى السلة</a>
                  </div>
                <button class="log"><a href="#" id="logout-link" class="logout-link">تسجيل الخروج</a></button>
            `;
            document.getElementById('logout-link').addEventListener('click', handleLogout);
            updateCartCount();

            const cartDropdownToggle = document.getElementById('cart-dropdown-toggle');
            const cartDropdown = document.getElementById('cart-dropdown');
            if (cartDropdownToggle) 
            {
                cartDropdownToggle.addEventListener('click', (e) => 
                {
                    e.preventDefault();
                    renderCartDropdown();
                    cartDropdown.classList.toggle('active');
                });

                document.addEventListener('click', (e) => 
                {
                    if (!cartDropdownToggle.contains(e.target) && !cartDropdown.contains(e.target) && e.target.id !== 'cart-dropdown-toggle' && e.target.parentElement.id !== 'cart-dropdown-toggle' ) 
                    {
                        cartDropdown.classList.remove('active');
                    }
                });
            }
        } 
        else 
        {
            authContainer.innerHTML = `
                <button class="log"><a href="login.html?action=login" class="login-link">تسجيل الدخول</a></button>
                <button class="log"><a href="login.html?action=register" class="register-link">تسجيل</a></button>
            `;
        }
    }
    // تحديث عدد المنتجات في السلة
    function updateCartCount() 
    {
        const cartCountEl = document.getElementById('cart-count');
        if (!cartCountEl) return;
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.textContent = totalItems;
    }
    // تسجيل الخروج
    function handleLogout(e) 
    {
        e.preventDefault();
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
    //الكروت ومحتوى الصفحة الرئيسية
    function renderProducts(items) 
    {
        const container = document.getElementById('products-container');
        if (!container) return;
        container.innerHTML = '';
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        const favoriteItems = JSON.parse(localStorage.getItem('favoriteItems') || '[]');
        items.forEach(item => {
            const isAddedToCart = cartItems.some(cartItem => cartItem.id === item.id);
            const isFavorited = favoriteItems.some(favItem => favItem.id === item.id);
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="product-image">
                <div class="product-details">
                    <h3 class="product-title">${item.name}</h3>
                    <p class="product-price">السعر: <span class="price">$${item.price}</span></p>
                    <p class="product-category">الفئة: ${item.category}</p>
                    <div class="card-actions">
                        <i class="fa-heart ${isFavorited ? 'fas' : 'far'}" data-id="${item.id}"></i>
                        <button class="${isAddedToCart ? 'remove-from-cart-btn' : 'add-to-cart-btn'}" data-id="${item.id}">
                            ${isAddedToCart ? 'إزالة من السلة' : 'إضافة إلى السلة'}
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(productCard);
        });
    }
    // بتشوف الأزرار قبل التسجيل وبعد
    function attachProductEventListeners() 
    {
        const container = document.getElementById('products-container');
        if (container) 
        {
            container.addEventListener('click', (e) => 
            {
                const target = e.target.closest('.add-to-cart-btn, .remove-from-cart-btn, .fa-heart');
                if (!target) return;

                const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
                if (!isLoggedIn) 
                {
                    alert('يجب تسجيل الدخول أولاً لإضافة منتجات إلى السلة أو المفضلة.');
                    window.location.href = 'login.html';
                    return;
                }

                const productId = parseInt(target.dataset.id);
                if (target.classList.contains('add-to-cart-btn') || target.classList.contains('remove-from-cart-btn')) 
                {
                    handleCartAction(target);
                } 
                else if (target.classList.contains('fa-heart')) 
                {
                    handleFavorite(target);
                }
            });
        }
    }
    // تضيف وتشيل المنتجات في السلة
    function handleCartAction(target) 
    {
        const productId = parseInt(target.dataset.id);
        let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        if (target.classList.contains('add-to-cart-btn')) 
            {
            const productToAdd = productsData.find(p => p.id === productId);
            if (productToAdd) 
            {
                const existingItem = cartItems.find(item => item.id === productId);
                if (existingItem) 
                {
                    existingItem.quantity++;
                } 
                else 
                {
                    cartItems.push
                    ({
                        ...productToAdd,
                        quantity: 1
                    });
                }
            }
        } 
        else if (target.classList.contains('remove-from-cart-btn')) 
        {
            cartItems = cartItems.filter(item => item.id !== productId);
        }
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        renderProducts(productsData);
        updateCartCount();
    }
    // القلب
    function handleFavorite(target) 
    {
        const productId = parseInt(target.dataset.id);
        let favoriteItems = JSON.parse(localStorage.getItem('favoriteItems') || '[]');
        const isFavorited = favoriteItems.some(item => item.id === productId);
        if (isFavorited) 
        {
            favoriteItems = favoriteItems.filter(item => item.id !== productId);
            target.classList.remove('fas');
            target.classList.add('far');
        } 
        else 
        {
            const productToAdd = productsData.find(p => p.id === productId);
            if (productToAdd) 
            {
                favoriteItems.push(productToAdd);
            }
            target.classList.add('fas');
            target.classList.remove('far');
        }
        localStorage.setItem('favoriteItems', JSON.stringify(favoriteItems));
    }
    // البحث
    function handleSearch(e) 
    {
        const query = (e.target.value || '').toLowerCase().trim();
        const searchBy = document.getElementById('search-by').value;
        const filteredProducts = productsData.filter(product => 
            {
            if (searchBy === 'name') 
            {
                return product.name.toLowerCase().includes(query);
            }
            if (searchBy === 'category') 
            {
                return product.category.toLowerCase().includes(query);
            }
            return true;
        });
        renderProducts(filteredProducts);
    }
    // التسجيل
    function handleRegister(e) 
    {
        e.preventDefault();
        const firstName = document.getElementById('register-first-name').value;
        const lastName = document.getElementById('register-last-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.some(user => user.email === email)) 
        {
            alert('هذا البريد الإلكتروني مسجل بالفعل!');
            return;
        }
        users.push
        ({
            firstName,
            lastName,
            email,
            password
        });
        localStorage.setItem('users', JSON.stringify(users));
        alert('تم إنشاء الحساب بنجاح!');
        window.location.href = 'login.html?action=login';
    }
    //تسجيل الدخول
    function handleLogin(e) 
    {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const storedUser = users.find(user => user.email === email && user.password === password);
        if (storedUser) 
        {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUser', storedUser.firstName);
            window.location.href = 'index.html';
        } 
        else 
        {
            alert('البريد الإلكتروني أو كلمة المرور غير صحيحة.');
        }
    } 
    // سلة المشتريات في cart.html
    function renderCartItems() 
    {
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        const cartContainer = document.getElementById('cart-items-container');
        if (!cartContainer) return;
        cartContainer.innerHTML = '';
        let totalPrice = 0;
        if (cartItems.length === 0) 
        {
            cartContainer.innerHTML = `<p class="div1" style="text-align: center;">سلة المشتريات فارغة.</p>`;
        }
        cartItems.forEach(item => 
        {
            const cartItemEl = document.createElement('div');
            cartItemEl.classList.add('cart-item');
            totalPrice += item.price * item.quantity;
            cartItemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="cart-item-category">الفئة: ${item.category}</p>
                    <p class="cart-item-price">السعر: <span class="price">$${item.price}</span></p>
                </div>
                <div class="quantity-control">
                    <button class="quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                    <span class="quantity-input" data-id="${item.id}">${item.quantity}</span>
                    <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                </div>
                <button class="remove-from-cart-btn" data-id="${item.id}">إزالة من السلة</button>
            `;
            cartContainer.appendChild(cartItemEl);
        });
        document.getElementById('total-price').textContent = `$${totalPrice.toFixed(2)}`;
    }
    // بتزيد وتنقص المنتج وتحدث العدد على السلة
    function attachCartEventListeners() 
    {
        const container = document.getElementById('cart-items-container');
        if (container) 
        {
            container.addEventListener('click', (e) => 
            {
                const target = e.target;
                const productId = parseInt(target.dataset.id);
                let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
                const item = cartItems.find(i => i.id === productId);

                if (target.classList.contains('increase-quantity')) 
                {
                    if (item) item.quantity++;
                } 
                else if (target.classList.contains('decrease-quantity')) 
                {
                    if (item) 
                    {
                        item.quantity--;
                        if (item.quantity === 0) 
                        {
                            cartItems = cartItems.filter(i => i.id !== productId);
                        }
                    }
                } 
                else if (target.classList.contains('remove-from-cart-btn')) 
                {
                    cartItems = cartItems.filter(i => i.id !== productId);
                }

                localStorage.setItem('cartItems', JSON.stringify(cartItems));
                renderCartItems();
                updateCartCount();
            });
        }
    }
    // المنتجات المفضلة
    function renderFavoriteItemsInCartPage() 
    {
        const favoriteItems = JSON.parse(localStorage.getItem('favoriteItems') || '[]');
        const favoriteContainer = document.getElementById('favorite-items-container');
        if (!favoriteContainer) return;
        favoriteContainer.innerHTML = '';
        
        if (favoriteItems.length === 0) 
        {
            favoriteContainer.classList.add('empty-container');
            favoriteContainer.innerHTML = `<p class="empty-list-message">لا يوجد لديك منتجات مفضلة.</p>`;
        } 
        else 
        {
            favoriteContainer.classList.remove('empty-container');
            favoriteItems.forEach(item => 
            {
                const productCard = document.createElement('div');
                productCard.classList.add('product-card');
                productCard.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="product-image">
                    <div class="product-details">
                        <h3 class="product-title">${item.name}</h3>
                        <p class="product-category">الفئة: ${item.category}</p>
                        <div class="card-actions">
                            <i class="fa-heart fas" data-id="${item.id}"></i>
                        </div>
                    </div>`;
                    favoriteContainer.appendChild(productCard);
            });
        }
        favoriteContainer.addEventListener('click', (e) => 
        {
            const target = e.target.closest('.add-to-cart-btn, .fa-heart');
            if (!target) return;
            const productId = parseInt(target.dataset.id);
        
            if (target.classList.contains('add-to-cart-btn')) 
            {
                handleCartAction(target);
            } 
            else if (target.classList.contains('fa-heart')) 
            {
                let favoriteItems = JSON.parse(localStorage.getItem('favoriteItems') || '[]');
                favoriteItems = favoriteItems.filter(item => item.id !== productId);
                localStorage.setItem('favoriteItems', JSON.stringify(favoriteItems));
                renderFavoriteItemsInCartPage();
            }
        });
    }
    // dropdown السلة
    function renderCartDropdown() 
    {
        const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        const cartDropdownItemsContainer = document.getElementById('cart-dropdown-items');
        if (!cartDropdownItemsContainer) return;
        cartDropdownItemsContainer.innerHTML = '';
        
        if (cartItems.length === 0) 
        {
            cartDropdownItemsContainer.innerHTML = `<p style="text-align: center; padding: 10px;">السلة فارغة</p>`;
        } 
        else 
        {
            cartItems.forEach(item => 
            {
                const itemEl = document.createElement('div');
                itemEl.classList.add('cart-dropdown-item');
                itemEl.innerHTML = `
                    <div class="dropdown-item-details">
                        <span class="dropdown-item-name">${item.name}</span>
                        <span class="dropdown-item-price">السعر: <span class="price-value">$${(item.price * item.quantity).toFixed(2)}</span></span>
                    </div>
                    <div class="dropdown-quantity-control">
                        <button class="dropdown-quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                        <span class="dropdown-quantity-input">${item.quantity}</span>
                        <button class="dropdown-quantity-btn increase-quantity" data-id="${item.id}">+</button>
                    </div>
                `;
                cartDropdownItemsContainer.appendChild(itemEl);
            });
        }

        const dropdownButtons = cartDropdownItemsContainer.querySelectorAll('.dropdown-quantity-btn');
        dropdownButtons.forEach(button => {
            button.addEventListener('click', (e) => 
            {
                e.preventDefault();
                const productId = parseInt(e.target.dataset.id);
                let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
                const item = cartItems.find(i => i.id === productId);

                if (e.target.classList.contains('increase-quantity')) 
                {
                    if (item) item.quantity++;
                } 
                else if (e.target.classList.contains('decrease-quantity')) 
                {
                    if (item && item.quantity > 1) 
                    {
                        item.quantity--;
                    } 
                    else if (item && item.quantity === 1) 
                    {
                        cartItems = cartItems.filter(i => i.id !== productId);
                    }
                }
                localStorage.setItem('cartItems', JSON.stringify(cartItems));
                updateCartCount();
                renderCartDropdown(); 
                e.stopPropagation(); 
            });
        });
    }
    // بيشوف وظيفة كل صفحةزي مشرف كده
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') 
    {
        renderProducts(productsData);
        updateHeaderState();
        const searchInput = document.getElementById('search-input');
        if (searchInput) searchInput.addEventListener('input', handleSearch);
        const searchBtn = document.getElementById('search-btn');
        if (searchBtn) searchBtn.addEventListener('click', handleSearch);
        attachProductEventListeners();
    } 
    else if (window.location.pathname.endsWith('login.html')) 
    {
        const urlParams = new URLSearchParams(window.location.search);
        const action = urlParams.get('action');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        if (action === 'register') 
        {
            loginForm.classList.remove('active');
            registerForm.classList.add('active');
        } 
        else 
        {
            loginForm.classList.add('active');
            registerForm.classList.remove('active');
        }

        const loginFormContent = document.getElementById('login-form-content');
        if (loginFormContent) loginFormContent.addEventListener('submit', handleLogin);
        const registerFormContent = document.getElementById('register-form-content');
        if (registerFormContent) registerFormContent.addEventListener('submit', handleRegister);
        const showRegisterBtn = document.getElementById('show-register');
        const showLoginBtn = document.getElementById('show-login');
        if (showRegisterBtn) showRegisterBtn.addEventListener('click', (e) => 
        {
            e.preventDefault();
            loginForm.classList.remove('active');
            registerForm.classList.add('active');
        });
        if (showLoginBtn) showLoginBtn.addEventListener('click', (e) => 
        {
            e.preventDefault();
            registerForm.classList.remove('active');
            loginForm.classList.add('active');
        });
    } 
    else if (window.location.pathname.endsWith('cart.html')) 
    {
        updateHeaderState();
        renderCartItems();
        renderFavoriteItemsInCartPage();
        attachCartEventListeners();
    }
});