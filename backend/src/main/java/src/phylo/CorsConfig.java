package src.phylo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {
        @Bean
        public WebMvcConfigurer corsConfigurer() {
                return new WebMvcConfigurer() {
                        @Override
                        public void addCorsMappings(CorsRegistry registry) {
                                registry.addMapping("/**")  // Change from /api/** to /**
                                        .allowedOrigins("http://localhost:5173")
                                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")  // Add OPTIONS
                                        .allowedHeaders("*")
                                        .allowCredentials(true);  // Add this if you send cookies
                        }
                };
        }
}