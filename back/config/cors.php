<?php
return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    // ❌ REMOVE the wildcard '*'
    // 'allowed_origins' => ['*'],

    // ✅ ADD your exact frontend URL
    'allowed_origins' => ['http://localhost:5173'],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    // ✅ MAKE SURE this is set to true
    'supports_credentials' => true,
];
