pipeline {
    agent any
 
    environment {
        NODE_OPTIONS = "--max-old-space-size=1024"
    }
 
    stages {
 
        stage('Checkout Source Code') {
            steps {
                git branch: 'main',
                url: 'https://github.com/hiteshburela/helpdesk-system.git',
                credentialsId: 'github-pat'
            }
        }
 
        stage('Frontend Build') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }
 
        stage('Deploy to Nginx') {
            steps {
                sh '''
                sudo rm -rf /var/www/html/*
                sudo cp -r frontend/build/* /var/www/html/
                '''
            }
        }
 
    }
 
    post {
 
        success {
            echo 'Deployment Successful'
        }
 
        failure {
            echo 'Deployment Failed'
        }
 
        always {
            cleanWs()
        }
    }
}
