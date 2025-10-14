import winston from 'winston';

export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine( 
    winston.format.timestamp(), 
    winston.format.printf(({ level, message, timestamp }) => 
      `[${timestamp}] ${level}: ${message}`
    ) 
  ),
  transports: [ 
    new winston.transports.File({ filename: 'logs/execution.log' }), 
    new winston.transports.Console() 
  ]
});