PostgreSQL is a databse system.
What is a database system?
So when we have an application that we need to store some data inside our database, PostgreSQL is gonna help us manage those application data in a structured way. 
And it is very popular among the database systems because it's gonna give us developers so many advantages that other database systems lack in.
reliability
using SQL (structured query language) most of the time. (SQL is the language that we use to talk to relational databases.)
Postgres is extremely strong in storing and query all those relational data that are written in SQL language.
There are also advanced features that Postgres provides, such as indexes, transactions, full text search and etc.

One important topic is that what is the difference between a relational database and a non-relational database:
1. Relational databases store data in a table. And these tables can be connected using relationships. example:
users table
posts table
comments table

1 post -> belongs to -> 1 user
1 comment -> belongs to -> 1 post
The connections that we have in the two above examples are called "relationships".

1 user -> can have -> many posts
The above example is called "one-to-many relationships".

2. Non-relational databases don't organize data using connected tables. 
So for non-relational databases such as MongoDB, they use "documents" or "key-value pairs" for storing data.s

---
## One question here would be that when using relational databases is a good choice:
We use relational databases such as PostgreSQL, when we have data that has "clear structure" and "proper relationship".
It's also good to use a relational database for situations in which we need to use "transactions", "joins", and situations in which we need a "strong validation at database level". example:
Creating a banking application
Creating an e-commerce application
creating a CRM application (Customer Relationship Management software)

## Also, let's understand mainly using a non-relational database is a good choice:
When we have data, that changes very often. 
When we don't need much joins. 
when we want to save data as documents that are independent.

In this case, you can use non-relational databases. (not a must)

---
This topic about when it's good to use a relational database and when it's good to use a non-relational database is very important. Because inside companies, when we want to build new products, there are going to be lots of discussions about how we are going to save data, business logics, etc. So choosing the wrong database can take a lot of costs for repairing, a lot of timing for migrating and etc.