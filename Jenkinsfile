
pipeline {
   agent any
   environment {
       NODE_OPTIONS = "--max-old-space-size=1024"
       PYTHON = 'python3'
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
       stage('Backend Setup') {
           steps {
               dir('backend') {
                   sh '$PYTHON -m pip install --upgrade pip --break-system-packages'
                   sh '$PYTHON -m pip install -r requirements.txt --break-system-packages'
               }
           }
       }
       stage('Backend Validation') {
           steps {
               dir('backend') {
                   sh '$PYTHON -m py_compile app.py'
               }
           }
       }
       stage('Deploy Frontend') {
           steps {
               sh '''
               sudo rm -rf /var/www/html/*
               sudo cp -r frontend/build/* /var/www/html/
               '''
           }
       }
       stage('Deploy Backend') {
           steps {
               dir('backend') {
                   sh 'pkill -f "app.py" || true'
                   sh '''
                       export JENKINS_NODE_COOKIE=dontKillMe
                       nohup $PYTHON app.py > /tmp/backend.log 2>&1 &
                   '''
               }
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
