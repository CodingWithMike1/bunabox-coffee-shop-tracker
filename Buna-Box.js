
    /* shop Information */
    let shopInformation = {
        name: 'BunaBox',
        location: 'Addis Ababa',
        ownersName: 'Michael'
    }

    /* Customer Orders */
    let customerOrders = [
        {
            OrderId: 1,
            CustomerName: 'Samuel',
            ItemName: 'Coffee',
            Quantity: 2,
            PricePerItem: 30,
            PaymentStatus: 'Pending'
        },
        {
            OrderId: 2,
            CustomerName: 'Sara',
            ItemName: 'Tea',
            Quantity: 1,
            PricePerItem: 20,
            PaymentStatus: 'Paid'
        },
        {
            OrderId: 3,
            CustomerName: 'Dawit',
            ItemName: 'Sandwich',
            Quantity: 2,
            PricePerItem: 60,
            PaymentStatus: 'Pending'
        },
        {
            OrderId: 4,
            CustomerName: 'Liya',
            ItemName: 'Machiato',
            Quantity: 1,
            PricePerItem: 90,
            PaymentStatus: 'Paid'
        },
        {
            OrderId: 5,
            CustomerName: 'Mahi',
            ItemName: 'Juice',
            Quantity: 1,
            PricePerItem: 70,
            PaymentStatus: 'Pending'
        },
        {
            OrderId: 6,
            CustomerName: 'Nahom',
            ItemName: 'Cake',
            Quantity: 2,
            PricePerItem: 120,
            PaymentStatus: 'Paid'
        }
    ];
        
   /*  total number of orders */
    function totalOrders() {
        let total = customerOrders.reduce((sum, CData) => { 
        return sum + CData.Quantity;
        }, 0);

    return total;
    }

    /* Count how many orders are pending */
    function PendingOrdersNumber() {
        let Pending = customerOrders.filter(CData => CData.PaymentStatus === 'Pending').reduce((sum, CData) => {
            return sum + CData.Quantity;
        }, 0);
        return Pending;
    }

    /* Count how many orders are paid */
    function PaidOrdersNumber() {
        let Paid = customerOrders.filter(CData => CData.PaymentStatus === 'Paid').reduce((sum, CData) => {
            return sum + CData.Quantity;
        }, 0);
        return Paid;
    }

    /* total order number*/
    function totalOrderNumber() {
        let total = customerOrders.reduce((sum, CData) => {
            return sum + CData.Quantity;
        }, 0);
        return total;
    }

    /* total revenue colected from paid */
    function totalPaidRevenue () {
        let revenue = customerOrders.filter(CData => CData.PaymentStatus === 'Paid').reduce((sum, CData) => {
            return sum + (CData.PricePerItem * CData.Quantity);
        }, 0);
        return revenue;
    }

    /* total revenue colected from pending */
    function totalPendingRevenue () {
        let revenue = customerOrders.filter(CData => CData.PaymentStatus === 'Pending').reduce((sum, CData) => {
            return sum + (CData.PricePerItem * CData.Quantity);
        }, 0);
        return revenue;
    }

    /* avarage order value */
    function avarageOrder () {
        let totalOrderValue = customerOrders.reduce((sum, CData) => {
            return sum + CData.PricePerItem;
        }, 0)
        let numberOfOrders = customerOrders.reduce((sum, CData) => {
            return sum + CData.Quantity;
        }, 0)
        return totalOrderValue/numberOfOrders;
    }

    /* expensive order */
    function expensiveOrders () {
        let expensiveOrder = customerOrders.reduce((highest, current) => {
            if (current.PricePerItem > highest.PricePerItem) {
                return current;
            }else {
                return highest;
            }
        })

        return expensiveOrder;
    }
    
    /* uniquness */
    function uniqueOrders() {
        let uniqueOrders = customerOrders.filter(CData => CData.ItemName === 'Coffee' || CData.ItemName === 'Tea' || CData.ItemName === 'Sandwich' || CData.ItemName === 'Machiato' || CData.ItemName === 'Juice' || CData.ItemName === 'Cake');
        return uniqueOrders.map(CData => CData.ItemName);
    }

    /* specific customer */
    function specificCustomer () {
        let customer = customerOrders.find(CData => CData.CustomerName === 'Nahom');
        return customer;
    }

    /* filter based on item name */
    function orderedItem() {
        let orderedItem = customerOrders.filter(CData => CData.ItemName === 'Coffee');
        return orderedItem;
    }

    /* total order value */
    function totalPrice() {
        let Price = customerOrders.reduce((sum,CData) => {
            return sum + (CData.PricePerItem * CData.Quantity);
        }, 0);
        return Price;
    }


    console.log(shopInformation);
    console.log(customerOrders);
    console.log(totalOrderNumber());
    console.log(PaidOrdersNumber());
    console.log(PendingOrdersNumber());
    console.log(totalPaidRevenue());
    console.log(totalPendingRevenue());
    console.log(totalPrice());
    console.log(avarageOrder());
    console.log(expensiveOrders());
    console.log(uniqueOrders());
    console.log(specificCustomer());
    